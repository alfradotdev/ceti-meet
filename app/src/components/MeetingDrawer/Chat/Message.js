import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
import { withStyles } from '@material-ui/core/styles';
import DOMPurify from 'dompurify';
import marked from 'marked';
import Paper from '@material-ui/core/Paper';
import Typography from '@material-ui/core/Typography';
import { useIntl } from 'react-intl';
import Avatar from '@material-ui/core/Avatar';
import { blueGrey, deepOrange } from '@material-ui/core/colors';

const linkRenderer = new marked.Renderer();

linkRenderer.link = (href, title, text) =>
{
	title = title ? title : href;
	text = text ? text : href;

	return `<a target='_blank' href='${ href }' title='${ title }'>${ text }</a>`;
};

const styles = (theme) =>
	({
		root :
		{
			display      : 'flex',
			marginBottom : theme.spacing(1),
			padding      : theme.spacing(1),
			flexShrink   : 0
		},
		selfMessage :
		{
			marginLeft : 'auto'
		},
		remoteMessage :
		{
			marginRight : 'auto'
		},
		text :
		{
			'& p' :
			{
				margin : 0
			}
		},
		content :
		{
			marginLeft : theme.spacing(1)
		},
		avatar :
		{
			borderRadius : '50%',
			height       : '2rem',
			alignSelf    : 'center'
		},
		green :
			{
				color      : 'rgba(0, 153, 0, 1)',
				marginLeft : theme.spacing(2)
			},
		orange : {
			color           : theme.palette.getContrastText(deepOrange[500]),
			backgroundColor : deepOrange[500]
		},
		blue : {
			color           : theme.palette.getContrastText(blueGrey[500]),
			backgroundColor : blueGrey[500]
		}
	});

const Message = (props) =>
{
	const intl = useIntl();

	const {
		self,
		picture,
		text,
		time,
		name,
		classes
	} = props;

	const meName = intl.formatMessage({
		id             : 'room.me',
		defaultMessage : 'Me'
	});

	return (
		<Paper
			className={classnames(
				classes.root,
				self ? classes.selfMessage : classes.remoteMessage
			)}
		>
			{(typeof picture !== 'undefined' && picture != null) ?
				<img alt='Peer avatar' className={classes.avatar} src={picture}/>
				:
				<Avatar className={self ? classes.blue : classes.orange}>{self ? meName : window.avatar.initials(name)}</Avatar>
			}
			<div className={classes.content}>
				<Typography
					className={classes.text}
					variant='subtitle1'
					// eslint-disable-next-line react/no-danger
					dangerouslySetInnerHTML={{ __html : DOMPurify.sanitize(
						marked.parse(
							text,
							{ renderer: linkRenderer }
						),
						{
							ALLOWED_TAGS : [ 'a' ],
							ALLOWED_ATTR : [ 'href', 'target', 'title' ]
						}
					) }}
				/>
				<Typography variant='caption'>
					{ self ?
						intl.formatMessage({
							id             : 'room.me',
							defaultMessage : 'Me'
						})
						:
						name
					} - {time}
				</Typography>
			</div>
		</Paper>
	);
};

Message.propTypes =
{
	self    : PropTypes.bool,
	picture : PropTypes.string,
	text    : PropTypes.string,
	time    : PropTypes.object,
	name    : PropTypes.string,
	classes : PropTypes.object.isRequired
};

export default withStyles(styles)(Message);