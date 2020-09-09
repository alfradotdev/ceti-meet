import React from 'react';
import { withStyles } from '@material-ui/core/styles';
import Typography from '@material-ui/core/Typography';
import { Grid } from '@material-ui/core';
import * as appPropTypes from '../appPropTypes';
import PropTypes from 'prop-types';

const styles = (theme) =>
	({
		root : {
			width                          : '40px',
			height                         : '40px',
			margin                         : 0,
			left                           : '30px',
			top                            : '6px',
			padding                        : '6px',
			backgroundImage                : 'var(--molecule_logo_image)',
			backgroundRepeat               : 'no-repeat',
			[theme.breakpoints.down('xs')] :
				{
					height : '43px',
					left   : '15px'
				}
		},
		menuButton :
			{
				margin  : 0,
				padding : 0
			},
		logo :
			{
				height                         : '43px',
				[theme.breakpoints.down('sm')] : {
					width : '70px'
				},
				[theme.breakpoints.down('xs')] : {
					width : '55px'
				}
			},
		transparentLogo :
			{
				opacity                        : 0.3,
				height                         : '43px',
				[theme.breakpoints.down('sm')] : {
					width : '70px'
				},
				[theme.breakpoints.down('xs')] : {
					width : '55px'
				}
			},
		title :
			{
				position                     : 'relative',
				display                      : 'none',
				top                          : '8px',
				marginLeft                   : 8,
				[theme.breakpoints.up('sm')] :
					{
						display : 'block'
					},
				'&::first-letter' : {
					float       : 'left',
					fontSize    : '30px',
					lineHeight  : '25px',
					padding     : '2px',
					marginRight : '0'
				}
			}
	});

const Logo = (props) =>
{
	const {
		room,
		classes,
		withTitle
	} = props;

	const currentMeet = window.meetingsManage.currentMeetDescription();

	let segmentTitle=[];

	if (typeof currentMeet != 'undefined' && currentMeet != null)
	{
		segmentTitle = currentMeet.split(' ');
	}

	const titleStyle = room && room.permanentHideTopBar ? {
		opacity : 0.2
	} : {
		opacity : 1
	};

	return (
		<Grid container>
			<div color='inherit'/>
			{ window.config.logo ?
				<img
					alt='Logo'
					className={room && room.permanentHideTopBar ? classes.transparentLogo : classes.logo}
					src={window.config.logo}
				/> :
				<div
					className={classes.root}
					color='inherit'
				/>
			}
			{withTitle &&
				<Typography
					className={classes.title}
					variant='h6'
					color='inherit'
					noWrap
				>
					{segmentTitle.length ?
						<React.Fragment>
							<small style={{ paddingLeft: '2px', ...titleStyle }}>{currentMeet}</small>
						</React.Fragment>
						:
						<React.Fragment>
							<span style={titleStyle}>
								{window.config.title ? window.config.title : 'CETI Meet'}
							</span>
						</React.Fragment>
					}
				</Typography>
			}
		</Grid>
	);
};

Logo.propTypes =
	{
		room      : appPropTypes.Room.isRequired,
		withTitle : PropTypes.bool.isRequired
	};

export default withStyles(styles, { withTheme: true })(Logo);