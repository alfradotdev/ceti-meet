import React from 'react';
import { withStyles } from '@material-ui/core/styles';
import PropTypes from 'prop-types';
import TopBar from './TopBar';
import CookieInfo from './CookieInfo';
import { connect } from 'react-redux';
import { withRoomContext } from '../../RoomContext';
import Ceti from './Ceti';

const styles = (theme) =>
	({
		root :
		{
			backgroundColor  		: '#ffffff',
			position           : 'fixed',
			display            : 'flex',
			width              : '100%',
			height             : '100%',
			backgroundPosition : 'center',
			backgroundSize     : 'cover',
			backgroundRepeat   : 'no-repeat'
		},
		content : {
			position                       : 'fixed',
			paddingLeft                    : '50px',
			paddingRight                   : '50px',
			height                         : 'calc(100% - 90px)',
			minHeight                      : 'calc(100% - 90px)',
			width                          : '100vw',
			top                           	: '60px',
			overflowY                      : 'auto',
			fontSize                       : '1rem',
			animation                      : '.5s ease-in fadeIn 0s forwards',
			[theme.breakpoints.down('xs')] :
				{
					paddingLeft		: '10px',
					paddingRight	: '10px'
				}
		},
		head : {
			position        : 'absolute',
			backgroundColor : '#fafafa',
			top             : '0px',
			width        			: '100%',
			height       			: '60px'
		},
		logo :
		{
			backgroundImage : 'var(--molecule_logo_image)',
			display         : 'block',
			paddingBottom   : '1vh'
		},
		loginButton :
		{
			position : 'absolute',
			right    : theme.spacing(2),
			top      : theme.spacing(2),
			padding  : 0
		},
		largeIcon :
		{
			fontSize : '2em'
		},
		largeAvatar :
		{
			width  : 50,
			height : 50
		},
		green :
		{
			color : 'rgba(0, 153, 0, 1)'
		}
	});

const BaseTemplate = (props) =>
{
	const {
		classes,
		content
	} = props;

	return (
		<div className={classes.root}>
			<TopBar classes={classes.head}
				icon={false}
			/>
			<div className={classes.content}>
				{content}
			</div>
			<CookieInfo/>
			<Ceti/>
		</div>
	);
};

BaseTemplate.propTypes = {
	content : PropTypes.object.isRequired,
	classes : PropTypes.object.isRequired
};

export default withRoomContext(connect()(
	withStyles(styles)(BaseTemplate))
);